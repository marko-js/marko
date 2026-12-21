// template.marko
const $template = "<button>start</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "LOADING");
const $await_content = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__promise = /*@__PURE__*/ _closure_get("promise/5", ($scope) => $if_content__await_promise($scope, $scope._._.promise || "idle"), ($scope) => $scope._._, "__tests__/template.marko/subscribe/promise#3");
const $if_content__setup = ($scope) => {
	$if_content__promise($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/4", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#2");
const $try_content__setup = $try_content__show;
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/2", $show__closure);
const $promise__closure = /*@__PURE__*/ _closure($if_content__promise);
const $promise__script = _script("__tests__/template.marko/effect/promise#0", ($scope) => $scope.promise && $scope.promise.then(() => {
	$show($scope, false);
}));
const $promise = /*@__PURE__*/ _let("promise/3", ($scope) => {
	$promise__closure($scope);
	$promise__script($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><div>settled</div>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$promise($scope, resolveAfter("loaded", 1));
}));
function $setup($scope) {
	$show($scope, true);
	$promise($scope, null);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
