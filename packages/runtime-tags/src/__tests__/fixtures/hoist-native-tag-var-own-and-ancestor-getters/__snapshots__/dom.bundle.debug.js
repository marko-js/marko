// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__el_getter = _hoist_resume("__tests__/template.marko/getter/el#0", "#div/0");
const $el_getter = _hoist_resume("__tests__/template.marko/getter/el#1", "#div/0", "BranchScopes:#text/0");
const $if_content__v__script = _script("__tests__/template.marko/effect/v#3", ($scope) => $scope.v().title = "t");
const $if_content__v = /*@__PURE__*/ _const("v", $if_content__v__script);
const $if_content__x = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__v($scope, $scope._.x && $if_content__el_getter($scope)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => {
	for (const e of $if_content__el_getter($scope)) e.id = "own";
});
const $if_content__setup = ($scope) => {
	$if_content__x._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<div></div>", " ", $if_content__setup);
const $x__OR__w__script = _script("__tests__/template.marko/effect/x+w#2", ($scope) => {
	$scope.w();
	for (const e of $el_getter($scope)) e.className = String($scope.x);
});
const $x__OR__w = /*@__PURE__*/ _or(3, $x__OR__w__script);
const $w = /*@__PURE__*/ _const("w", $x__OR__w);
const $x = /*@__PURE__*/ _let("x/1", ($scope) => {
	$if($scope, $scope.x ? 0 : 1);
	$w($scope, $scope.x && $el_getter($scope));
	$x__OR__w($scope);
});
function $setup($scope) {
	$x($scope, 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);
