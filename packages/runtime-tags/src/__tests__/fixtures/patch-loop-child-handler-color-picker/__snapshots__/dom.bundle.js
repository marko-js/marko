// tags/color-picker-header/index.marko
const $input_color = ($scope, input_color) => {
	_attr_style_item($scope.a, "background-color", input_color);
	_text($scope.b, input_color);
};

// tags/color-picker-selection/index.marko
const $input_onSelect__script = _script_patch(_filled_id("e0 e"), ($scope) => _on($scope.a, "click", $scope.e));

// tags/color-picker-footer/index.marko
function isHexColor(value) {
	return /^#[0-9a-f]{6}$/i.test(value);
}
const $setup__script = _script("c1", ($scope) => _on($scope.b, "input", function() {
	const { value } = $scope.b;
	const hex = value.startsWith("#") ? value : `#${value}`;
	if (isHexColor(hex)) $scope.f(hex);
}));
const $onSelect = ($scope) => function() {
	$scope._.f($scope.c);
};
_resumed.c0 = $onSelect;

// tags/color-picker/index.marko
const $selectedColor = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(7, ($scope) => $input_color($scope.a, $scope.h)));
const $colorChange = ($scope) => (_new_selectedColor) => $selectedColor($scope, _new_selectedColor);
_resumed.b0 = $colorChange;
