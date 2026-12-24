// template.marko
const sizes = {
	s: "Small",
	l: "Large"
};
const $label = ($scope, label) => _text($scope.b, ["Small", "Large"].map((sizes) => sizes === label ? `[${sizes}]` : sizes).join(" "));
const $size = /*@__PURE__*/ _let(2, ($scope) => $label($scope, sizes[$scope.c]));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$size($scope, "l");
}));
