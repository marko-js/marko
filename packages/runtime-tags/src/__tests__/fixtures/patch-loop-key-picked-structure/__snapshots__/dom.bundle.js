// tags/pick.marko
const $template = "<!><!><!>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;

// tags/rows.marko
const $for_content2__$params = ($scope, ch) => _text($scope.a, ch);
const $Box_content__v = /*@__PURE__*/ _fill("c7", /*@__PURE__*/ _let(0, ($scope) => _return($scope, $scope.a)));
const $Box_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$Box_content__v($scope, $scope._.M);
};
const $B_content = _content$1("c4", "<i>B</i>");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $for_content__A__OR__B = /*@__PURE__*/ _or(8, ($scope) => {
	$input_content($scope.c, $scope.M < "b" ? $scope._.e : $scope._.f);
	$for_content__dynamicTag($scope, $scope.M < "b" ? $scope._.e : $scope._.f);
});
const $for_content__A = /*@__PURE__*/ _for_closure(0, $for_content__A__OR__B, 6);
const $for_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<u> </u>", "D ", 0, $for_content2__$params);
const $for_content__if = /*@__PURE__*/ _if(3, "<s>first</s>");
const $for_content__setup__script = _script("c3", ($scope) => _on($scope.g, "click", function() {
	_var_change($scope.e, "+");
}));
const $for_content__setup = ($scope) => {
	$for_content__A._($scope);
	$for_content__B._($scope);
	$scope.e._ = $scope;
	$Box_content__setup($scope.e);
	_var($scope, 4, $for_content__box);
	$for_content__for($scope, [$scope.M.split("")]);
	$for_content__if($scope, $scope.M === "a" ? 0 : 1);
	$for_content__setup__script($scope);
};
const $for_content__B = /*@__PURE__*/ _for_closure(0, $for_content__A__OR__B, 7);
const $for_content__box = _var_resume("c2", ($scope, box) => _text($scope.h, box));
const $A_content = _content$1("c1", "<b>A</b>");
const $for = /*@__PURE__*/ _for_of(0, /*@__PURE__*/ ((_w0) => `<!><!><!>${_w0}<!><button class=box> </button>`)($template), /*@__PURE__*/ ((_w0) => `b%b%b/${_w0}&%0&b D l`)("b%c"), $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $valueChange = ($scope) => function(x) {
	$Box_content__v($scope, $scope._.M + x);
};
_resumed.c0 = $valueChange;

// template.marko
const $list = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_items($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$list($scope, [...$scope.g, { id: "y" + $scope.g.length }]);
}));
