// tags/frame.marko
const $inputassection_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $inputassection_content__shown = _let(2, ($scope) => $inputassection_content__dynamicTag($scope, $scope.c));
const $inputassection_content__input_kept = /*@__PURE__*/ _closure_get_setup("b2", 5, ($scope) => $inputassection_content__shown($scope, $scope._.e), 0, "b3", 0);
const $inputassection_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$inputassection_content__shown($scope, void 0);
}));
const $inputassection_content__setup = ($scope) => {
	$inputassection_content__input_kept($scope);
	$inputassection_content__setup__script($scope);
};
const $inputassection_content = /*@__PURE__*/ _content$1("b0", "<button>close</button><!><!>", " b%", $inputassection_content__setup);
_content_closures_resume($inputassection_content);

// template.marko
const $Kept_content__input_note = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => _text($scope.a, $scope._.d), 0, "a3", 0);
const $Kept_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Kept_content__input_note);
_content_closures_resume($Kept_content);
