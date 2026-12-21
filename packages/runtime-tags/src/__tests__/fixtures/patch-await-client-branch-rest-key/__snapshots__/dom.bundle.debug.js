// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__name__OR__rest = /*@__PURE__*/ _or(2, ($scope) => _text($scope["#text/1"], $scope._.name + ":" + Object.keys($scope._.rest).join("+")));
const $if_content__name = /*@__PURE__*/ _register("__tests__/template.marko/setup/name#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__name__OR__rest));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__rest._($scope);
	$if_content__user_title._($scope);
};
const $if_content__rest = /*@__PURE__*/ _register("__tests__/template.marko/setup/rest#5", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__name__OR__rest));
const $if_content__user_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/user_title#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr($scope["#p/0"], "title", $scope._.user_title)));
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", " D ", $if_content__setup);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#1", "open/6", ($scope) => $await_content__if($scope, $scope._.open ? 0 : 1));
const $await_content__setup = $await_content__open;
const $await_content__user = ($scope, user) => {
	$await_content__rest($scope, (({ name, ...rest }) => rest)(user || {}));
	$await_content__name($scope, user?.name);
	$await_content__user_title($scope, user?.title);
};
const $await_content__$params = $await_content__user;
const $await_content__rest = /*@__PURE__*/ _const("rest", $if_content__rest);
const $await_content__name = /*@__PURE__*/ _const("name", $if_content__name);
const $await_content__user_title = /*@__PURE__*/ _const("user_title", $if_content__user_title);
const $open__closure = /*@__PURE__*/ _closure($await_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", $open__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$await_content($scope);
	$open($scope, true);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_user = $await_promise;
const $input = ($scope, input) => $input_user($scope, input.user);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
