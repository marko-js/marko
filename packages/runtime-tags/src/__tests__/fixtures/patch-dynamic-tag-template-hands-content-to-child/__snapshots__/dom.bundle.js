// tags/keeper.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_content);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);

// tags/relay.marko
const $open = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, ($scope) => $input_open($scope.b, $scope.f)));
const $setup__script = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// tags/wrap.marko
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("d1", 5, ($scope) => _text($scope.a, $scope._.e), 0, "d2", 0);
const $inputas_content = /*@__PURE__*/ _content$1("d0", "<b> </b>", "D ", $inputas_content__input_note);
_content_closures_resume($inputas_content);
