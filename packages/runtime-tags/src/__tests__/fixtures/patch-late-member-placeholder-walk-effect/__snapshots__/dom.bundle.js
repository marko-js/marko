// template.marko
const $if_content__setup = _script("a0", ($scope) => {
	{
		const main = document.querySelector("main");
		main.dataset.ph = String(+(main.dataset.ph || 0) + 1);
	}
});
const $placeholder_content__if = /*@__PURE__*/ _if(0, "<b>ph</b>", 0, $if_content__setup);
const $placeholder_content__input_flag = /*@__PURE__*/ _closure_get(8, ($scope) => $placeholder_content__if($scope, $scope._.f ? 0 : 1), "a1", 0, "a5", 0);
const $placeholder_content = _content$1("a3", "<p>loading</p><!><!>", "b%", $placeholder_content__input_flag);
const $count = /*@__PURE__*/ _fill_let("a6", 7, ($scope) => _text($scope.b, $scope.h));
const $setup__script = _script("a4", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
