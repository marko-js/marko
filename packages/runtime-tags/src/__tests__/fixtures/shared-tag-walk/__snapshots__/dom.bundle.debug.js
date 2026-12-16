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
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_toast#2/var", ($_) => $toast, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><!><!><!>";
const $walks = "b%b%b%c";
const $await_content2__toast = _var_resume("__tests__/template.marko_4_toast#3/var", /*@__PURE__*/ _const("toast"));
const $await_content2__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.toast("a");
}));
const $await_content2__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $await_content2__toast);
	$await_content2__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "loading...");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "done");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(0, 3));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>a</button>`)($template$1), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $await_content2__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1");
const $await_content3 = /*@__PURE__*/ _await_content("#text/2", "late");
const $await_promise2 = /*@__PURE__*/ _await_promise("#text/2");
function $setup($scope) {
	$await_content2($scope);
	$await_content3($scope);
	$try($scope);
	$await_promise($scope, resolveAfter(0, 1));
	$await_promise2($scope, resolveAfter(0, 2));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
