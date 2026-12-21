// template.marko
const $template = "<form></form><button id=move>Move</button><button id=add>Add</button>";
const $walks = " b b b";
const $for_content__role__OR__value = /*@__PURE__*/ _or(4, ($scope) => {
	_attr_input_checkedValue_default($scope, "#input/0", $scope._.role, $scope.value);
	_attr_input_checkedValue_default($scope, "#input/1", $scope._.role, $scope.value);
});
const $for_content__role = /*@__PURE__*/ _for_closure("#form/0", $for_content__role__OR__value, 5);
const $for_content__setup = $for_content__role;
const $for_content__value = /*@__PURE__*/ _const("value", $for_content__role__OR__value);
const $for_content__$params = $for_content__value;
const $role = /*@__PURE__*/ _let("role/3", $for_content__role);
const $for = /*@__PURE__*/ _for_of_unkeyed("#form/0", "<input type=radio name=untouched><input type=radio name=picked>", " b ", $for_content__setup, $for_content__$params);
const $roles = /*@__PURE__*/ _let("roles/4", ($scope) => $for($scope, [$scope.roles]));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$role($scope, "user");
	});
	_on($scope["#button/2"], "click", function() {
		$roles($scope, [...$scope.roles, "owner"]);
		$role($scope, "owner");
	});
});
function $setup($scope) {
	$role($scope, "admin");
	$roles($scope, [
		"user",
		"admin",
		"guest"
	]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
