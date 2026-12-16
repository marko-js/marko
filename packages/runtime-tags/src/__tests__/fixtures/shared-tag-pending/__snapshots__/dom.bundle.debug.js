// tags/toasts.marko
const $template$1 = "<!><!>";
const $walks$1 = "c";
const $for_content__$params = ($scope, text) => _text($scope["#text/0"], text);
const $shared_content__for = /*@__PURE__*/ _for_of_unkeyed("#output/0", "<p> </p>", "D ", 0, $for_content__$params);
const $shared_content__list = /*@__PURE__*/ _let("list/1", ($scope) => {
	_return($scope, $_return($scope));
	$shared_content__for($scope, [$scope.list]);
});
const $shared_content__setup = ($scope) => $shared_content__list($scope, []);
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_toast#2/var", ($_) => $toast$1, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast$1 = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<button>a</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b0${_w0}& b`)("c");
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "loading...");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "done");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $try_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(0, 2));
};
const $try = /*@__PURE__*/ _try("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("c"), $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/3"], "click", function() {
	$scope.toast("a");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $toast);
	$try($scope);
	$setup__script($scope);
}
const $toast = _var_resume("__tests__/template.marko_0_toast#4/var", /*@__PURE__*/ _const("toast"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
