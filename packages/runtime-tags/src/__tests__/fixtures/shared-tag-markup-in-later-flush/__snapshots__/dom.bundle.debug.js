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
const $shared = /*@__PURE__*/ _shared("#shared/0", "__tests__/tags/toasts.marko_0_#shared#0/shared", ($_) => $toast, "<output class=toasts></output>", " ", $shared_content__setup);
const $toast = _shared_var_resume("__tests__/tags/toasts.marko_0_toast#2/var", /*@__PURE__*/ _const("toast", ($scope) => _return($scope, $scope.toast)), "#shared/0");
const $setup$1 = $shared;
const $_return = ($scope) => function(text) {
	$shared_content__list($scope, [...$scope.list, text]);
};
_resumed["__tests__/tags/toasts.marko_1/_return"] = $_return;
var toasts_default = /*@__PURE__*/ _template("__tests__/tags/toasts.marko", $template$1, "c", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<main><!><!><button class=toggle>toggle</button><button class=other>other</button></main>";
const $walks = "D%b%b b l";
const $if_content2__toast = _var_resume("__tests__/template.marko_5_toast#3/var", /*@__PURE__*/ _const("toast"));
const $if_content2__setup__script = _script("__tests__/template.marko_5", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.toast("b");
}));
const $if_content2__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content2__toast);
	$if_content2__setup__script($scope);
};
const $await_content__toast = _var_resume("__tests__/template.marko_4_toast#3/var", /*@__PURE__*/ _const("toast"));
const $await_content__setup__script = _script("__tests__/template.marko_4", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.toast("a");
}));
const $await_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $await_content__toast);
	$await_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "loading...");
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=a>a</button>`)($template$1), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter(0, 1));
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/4", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $if2 = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=b>b</button>`)($template$1), /*@__PURE__*/ ((_w0) => `b0${_w0}& b`)("c"), $if_content2__setup);
const $other = /*@__PURE__*/ _let("other/5", ($scope) => $if2($scope, $scope.other ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$show($scope, !$scope.show);
	});
	_on($scope["#button/3"], "click", function() {
		$other($scope, true);
	});
});
function $setup($scope) {
	$show($scope, true);
	$other($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
