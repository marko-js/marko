// template.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__content = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.g)));
const $Card_content__if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__content);
const $Card_content__open = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => $Card_content__if($scope, $scope.h ? 0 : 1)));
const $Card_content__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$Card_content__open($scope, !$scope.h);
}));
const $Card_content__setup = ($scope) => {
	$Card_content__open($scope, true);
	$Card_content__setup__script($scope);
};
const $Card_content__$params = ($scope, $params2) => {
	_text($scope.b, $params2[0].label);
	$Card_content__content($scope, $params2[0].content);
};
const $Card_content__content = /*@__PURE__*/ _const(6, $if_content__content);
const $Card_content = _content$1("a2", "<button class=toggle>t</button><p><!><!></p>", " bD%b%", $Card_content__setup, $Card_content__$params);
const $Label_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 9, ($scope) => _text($scope.a, $scope._.d), 0, "a5", 0);
const $Label_content = /*@__PURE__*/ _content$1("a0", "<em> </em>", "D ", $Label_content__input_label);
_content_closures_resume($Label_content);
