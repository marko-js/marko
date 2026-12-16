// tags/toasts.marko
const $template$1 = "<!><!>";
const $walks$1 = "c";
let first = true;
const $for_content__$params = ($scope, text) => _text($scope["#text/0"], text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed("#output/1", "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let("list/2", ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.list]);
});
const $shared_content__setup = ($scope) => {
	_text($scope["#text/0"], (() => {
		if (first) {
			first = false;
			throw new Error("first");
		}
	})());
	$shared_content__list($scope, []);
};
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_toast#2/var", ($_) => $toast, " <output class=toasts></output>", " b ", $shared_content__setup);
const $toast = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $if_content__toast = _var_resume("__tests__/template.marko_3_toast#3/var", /*@__PURE__*/ _const("toast"));
const $if_content__setup__script = _script("__tests__/template.marko_3", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.toast("a");
}));
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__toast);
	$if_content__setup__script($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "caught");
const $try_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("c"), $try_content__setup, 0, $catch_content);
const $setup = $try;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>a</button>`)($template$1), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
