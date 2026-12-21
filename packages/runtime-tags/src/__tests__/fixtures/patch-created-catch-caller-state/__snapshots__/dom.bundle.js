// tags/detail-view.marko
const $if_content__input_detail__script = _script_patch(_filled_id("b2 ^^d"), ($scope) => console.log("detail", $scope._._.d));
const $if_content__input_detail = /*@__PURE__*/ _closure_get_setup("b3", 5, ($scope) => {
	_text($scope.a, $scope._._.d);
	$if_content__input_detail__script($scope);
}, ($scope) => $scope._._, "b5", 1);
const $catch_content__if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content__input_detail);
const $catch_content__input_detail = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $catch_content__if($scope, $scope._.d ? 0 : 1), 0, "b5", 0);
const $catch_content__setup = $catch_content__input_detail;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b0", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $input_detail__closure = /*@__PURE__*/ _closure($catch_content__input_detail, $if_content__input_detail);
const $input_detail = /*@__PURE__*/ _const(3, $input_detail__closure);

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(8, ($scope) => {
	$input_detail($scope.b, $scope.i ? "n" + $scope.i : "");
	_text($scope.d, $scope.i);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.i + 1);
}));
