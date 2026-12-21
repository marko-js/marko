// tags/frame.marko
const $inputbox_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $inputbox_content__shown = _let(2, ($scope) => $inputbox_content__dynamicTag($scope, $scope.c));
const $inputbox_content__input_kept = /*@__PURE__*/ _closure_get_setup("c2", 5, ($scope) => $inputbox_content__shown($scope, $scope._.e), 0, "c3", 0);
const $inputbox_content__setup__script = _script("c1", ($scope) => _on($scope.a, "click", function() {
	$inputbox_content__shown($scope, void 0);
}));
const $inputbox_content__setup = ($scope) => {
	$inputbox_content__input_kept($scope);
	$inputbox_content__setup__script($scope);
};
const $inputbox_content = /*@__PURE__*/ _content$1("c0", "<button>close</button><!><!>", " b%", $inputbox_content__setup);
_content_closures_resume($inputbox_content);

// template.marko
const $Kept_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._.d), 0, "a3", 0);
const $Kept_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Kept_content__input_note);
_content_closures_resume($Kept_content);
