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
const $placeholder_content = _content$1("a3", "loading");
const $await_content__fn = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => $input_fn($scope.b, $scope._._.d), ($scope) => $scope._._);
const $await_content__setup = $await_content__fn;
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $await_content = /*@__PURE__*/ _await_content(0, /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__promise = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => $try_content__await_promise($scope, $scope._.e));
const $try_content__setup = ($scope) => {
	$try_content__promise($scope);
	$await_content($scope);
};
const $wrap_content__setup = /* @__PURE__ */ _try_resume("a4", 0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $wrap_content__$params = ($scope, $params2) => {
	$wrap_content__fn($scope, $params2[0].fn);
	$wrap_content__promise($scope, $params2[0].promise);
};
const $wrap_content__fn = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($await_content__fn));
const $wrap_content__promise = /*@__PURE__*/ _const(4, /* @__PURE__ */ _closure($try_content__promise));
const $wrap_content = _content$1("a0", "<!><!><!>", "b%", $wrap_content__setup, $wrap_content__$params);
