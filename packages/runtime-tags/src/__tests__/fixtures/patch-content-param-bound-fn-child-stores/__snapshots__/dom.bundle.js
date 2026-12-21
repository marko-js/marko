// tags/sink.marko
const $template = "<button class=call>call</button>";
const $input_fn__script = _script_patch(_filled_id("b0 d"), ($scope) => $scope.a.onclick = $scope.d);
const $input_fn = /*@__PURE__*/ _const(3, $input_fn__script);

// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("c0 e")] = $fn;

// template.marko
const $wrap_content__$params = ($scope, $params2) => $input_fn($scope.a, $params2[0].fn);
const $wrap_content = _content$1("a0", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), 0, $wrap_content__$params);
