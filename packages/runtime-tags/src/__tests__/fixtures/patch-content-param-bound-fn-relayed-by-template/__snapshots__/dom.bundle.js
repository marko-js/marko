// tags/inner.marko
const $template$1 = "<!><!><!>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content__OR__input_fn = /*@__PURE__*/ _or_setup("b0", 5, ($scope) => $dynamicTag($scope, $scope.d, ($_) => ({ held: $scope.e })));
const $input_content = /*@__PURE__*/ _const(3, $input_content__OR__input_fn);
const $input_fn$1 = /*@__PURE__*/ _const(4, $input_content__OR__input_fn);

// tags/mid.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $inner_content__held__script = _script_patch(_filled_id("c1 d"), ($scope) => $scope.a.onclick = $scope.d);
const $inner_content__held = /*@__PURE__*/ _const(3, $inner_content__held__script);
const $inner_content__$params = ($scope, $params2) => $inner_content__held($scope, $params2[0].held);
const $inner_content = _content$1("c0", "<button class=call>call</button>", " ", 0, $inner_content__$params);
function $setup($scope) {
	$input_content($scope.a, $inner_content($scope));
}
const $input_fn = ($scope, input_fn) => $input_fn$1($scope.a, input_fn);

// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("d0 e")] = $fn;

// template.marko
const $wrap_content__setup = ($scope) => $setup($scope.a);
const $wrap_content__$params = ($scope, $params2) => $input_fn($scope.a, $params2[0].fn);
const $wrap_content = _content$1("a0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks), $wrap_content__setup, $wrap_content__$params);
