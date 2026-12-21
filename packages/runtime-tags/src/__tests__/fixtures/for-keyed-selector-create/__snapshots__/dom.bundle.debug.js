// template.marko
const $template = "<button class=fill>fill</button><button class=select>select</button><button class=clear>clear</button><button class=prepend>prepend</button><ul></ul>";
const $walks = " b b b b b";
const $for_content__selected = /*@__PURE__*/ _for_selected("#ul/4", "selected", ($scope) => {
	_attr_class_item($scope["#li/0"], "active", $scope["#LoopKey"] === $scope._.selected);
	_attr($scope["#li/0"], "data-active", $scope._.selected === $scope["#LoopKey"]);
});
const $for_content__setup = ($scope) => {
	$for_content__selected._($scope);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for = /*@__PURE__*/ _for_of("#ul/4", "<li class=row> </li>", " D ", $for_content__setup);
const $rows__OR__selected = /*@__PURE__*/ _or(7, ($scope) => $for($scope, [$scope.selected == null ? $scope.rows : $scope.rows.slice(0, 2), "id"]));
const $rows = /*@__PURE__*/ _let("rows/5", $rows__OR__selected);
const $selected = /*@__PURE__*/ _let("selected/6", ($scope) => {
	$rows__OR__selected($scope);
	$for_content__selected($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$rows($scope, [{ id: 1 }, { id: 0 }]);
	});
	_on($scope["#button/1"], "click", function() {
		$selected($scope, $scope.selected === 1 ? null : 1);
	});
	_on($scope["#button/2"], "click", function() {
		$rows($scope, []);
	});
	_on($scope["#button/3"], "click", function() {
		$rows($scope, [{ id: 2 }, ...$scope.rows]);
		$selected($scope, 2);
	});
});
function $setup($scope) {
	$rows($scope, [
		{ id: "" },
		{ id: 1 },
		{ id: 2 }
	]);
	$selected($scope, null);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
