// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $if_content2__depth = /*@__PURE__*/ _register("b6", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Tree_content__tag_input_depth($scope.a, $scope._.e - 1)));
const $if_content2__setup = ($scope) => {
	$if_content2__depth._($scope);
	$scope.a._ = $scope._._;
	$Tree_content__setup($scope.a);
};
const $if_content__input_error = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$scope.b._ = $scope._;
	$Tree_content__setup($scope.b);
	$Tree_content__tag_input_depth($scope.b, 1);
};
const $Tree_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Tree_content__input_actions = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $Tree_content__dynamicTag($scope, $scope._.d), 0, "b2", 0);
const $Tree_content__setup = $Tree_content__input_actions;
const $Tree_content__if = /*@__PURE__*/ _if(1, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks), $if_content2__setup);
const $Tree_content__tag_input_depth = /*@__PURE__*/ _const(4, ($scope) => {
	$Tree_content__if($scope, $scope.e ? 0 : 1);
	$if_content2__depth($scope);
});
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Tree_content__walks), $if_content__setup);
const $input_error = /*@__PURE__*/ _const(4, ($scope) => {
	$if($scope, $scope.e ? 0 : 1);
	$if_content__input_error($scope);
});

// template.marko
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.a, $scope._.e), 0, "a4", 0);
const $actions_content = _content$1("a1", "<button>send <!></button>", "Db%", $actions_content__input_title);
const $error = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $input_error($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$error($scope, $scope.f ? void 0 : "bad");
}));
