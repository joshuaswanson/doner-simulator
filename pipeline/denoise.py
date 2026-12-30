import ctypes

import bpy
import numpy as np
from pathlib import Path

LIBRARY = Path(bpy.app.binary_path).parent.parent / "Resources" / "lib" / "libOpenImageDenoise.dylib"
CPU, FLOAT3 = 1, 3


def load():
    lib = ctypes.CDLL(str(LIBRARY))
    p, s, c = ctypes.c_void_p, ctypes.c_size_t, ctypes.c_char_p
    lib.oidnNewDevice.restype, lib.oidnNewDevice.argtypes = p, [ctypes.c_int]
    lib.oidnCommitDevice.argtypes = [p]
    lib.oidnNewFilter.restype, lib.oidnNewFilter.argtypes = p, [p, c]
    lib.oidnSetSharedFilterImage.argtypes = [p, c, p, ctypes.c_int, s, s, s, s, s]
    lib.oidnSetFilterBool.argtypes = [p, c, ctypes.c_bool]
    lib.oidnCommitFilter.argtypes = lib.oidnExecuteFilter.argtypes = [p]
    lib.oidnGetDeviceError.restype, lib.oidnGetDeviceError.argtypes = ctypes.c_int, [p, ctypes.POINTER(c)]
    return lib


def denoise(pixels, kinds=("RTLightmap", "RT")):
    lib = load()
    height, width, _ = pixels.shape
    source = np.ascontiguousarray(pixels, dtype=np.float32)
    message = ctypes.c_char_p()
    for kind in kinds:
        device = lib.oidnNewDevice(CPU)
        lib.oidnCommitDevice(device)
        result = np.zeros_like(source)
        filter_ = lib.oidnNewFilter(device, kind.encode())
        if filter_:
            for name, array in (("color", source), ("output", result)):
                lib.oidnSetSharedFilterImage(filter_, name.encode(), array.ctypes.data, FLOAT3, width, height, 0, 0, 0)
            if kind == "RT":
                lib.oidnSetFilterBool(filter_, b"hdr", True)
            lib.oidnCommitFilter(filter_)
            lib.oidnExecuteFilter(filter_)
        if lib.oidnGetDeviceError(device, ctypes.byref(message)) == 0:
            print("denoised with", kind, flush=True)
            return result
        print(kind, "unavailable:", message.value, flush=True)
    raise RuntimeError("OpenImageDenoise failed")
