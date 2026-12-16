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
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_#shared#0/shared", ($_) => $toast$1, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast$1 = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main><!>${_w0}<button class=b>b</button><button class=toggle>toggle</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D%b0${_w0}& b l`)("c");
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $if_content__toast = _var_resume("__tests__/template.marko_1_toast#4/var", /*@__PURE__*/ _const("toast"));
const $await_content = /*@__PURE__*/ _await_content("#text/3", "<span> </span>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/3", $await_content__$params);
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.toast("a");
}));
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$await_content($scope);
	_var($scope, "#childScope/0", $if_content__toast);
	$if_content__await_promise($scope, resolveAfter("late", 1));
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=a>a</button><!><!>`)($template$1), /*@__PURE__*/ ((_w0) => `b0${_w0}& b%c`)("c"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/3"], "click", function() {
		$scope.toast("b");
	});
	_on($scope["#button/4"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	_var($scope, "#childScope/1", $toast);
	$show($scope, true);
	$setup__script($scope);
}
const $toast = _var_resume("__tests__/template.marko_0_toast#6/var", /*@__PURE__*/ _const("toast"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
