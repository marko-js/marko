// template.marko
const $else_content2__created_name = /*@__PURE__*/ _if_closure(0, 1, ($scope) => _text($scope.a, $scope._.e));
const $else_content2__setup = $else_content2__created_name;
const $if_content3__created_posts = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.d));
const $if_content3__setup = $if_content3__created_posts;
const $else_content__controlled_name = /*@__PURE__*/ _if_closure(0, 1, ($scope) => _text($scope.a, $scope._.j));
const $else_content__setup = $else_content__controlled_name;
const $if_content2__controlled_posts = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.i));
const $if_content2__setup = $if_content2__controlled_posts;
const $if_content__created = _fill("a3", /*@__PURE__*/ _let(1, ($scope) => {
	$if_content__created_loaded($scope, $scope.b?.loaded);
	$if_content__created_posts($scope, $scope.b?.posts);
	$if_content__created_name($scope, $scope.b?.name);
}));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content3__setup, "<i> </i>", "D ", $else_content2__setup);
const $if_content__created_loaded = /*@__PURE__*/ _const(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1));
const $if_content__created_posts = /*@__PURE__*/ _const(3, $if_content3__created_posts);
const $if_content__created_name = /*@__PURE__*/ _const(4, $else_content2__created_name);
const $controlled = _fill_let_change("a1", 5, ($scope) => {
	$controlled_loaded($scope, $scope.f?.loaded);
	$controlled_posts($scope, $scope.f?.posts);
	$controlled_name($scope, $scope.f?.name);
});
const $if = /*@__PURE__*/ _if(0, "<h1> </h1>", "D ", $if_content2__setup, "<h2> </h2>", "D ", $else_content__setup);
const $controlled_loaded = /*@__PURE__*/ _const(7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $controlled_posts = /*@__PURE__*/ _const(8, $if_content2__controlled_posts);
const $controlled_name = /*@__PURE__*/ _const(9, $else_content__controlled_name);
function $valueChange() {}
_resumed.a0 = $valueChange;
