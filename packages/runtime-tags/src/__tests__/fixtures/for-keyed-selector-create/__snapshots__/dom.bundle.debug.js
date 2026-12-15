// template.marko
const $template = "<button class=fill>fill</button><button class=select>select</button><button class=clear>clear</button><button class=prepend>prepend</button><ul></ul>";
const $walks = " b b b b b";
const $for_content__selected = /*@__PURE__*/ _for_selector("#ul/4", "selected", ($scope) => _attr_class_item($scope["#li/0"], "active", $scope["#LoopKey"] === $scope._.selected), 0, 1);
const $for_content__setup = ($scope) => {
	$for_content__selected._($scope);
	_text($scope["#text/1"], $scope["#LoopKey"]);
};
const $for = /*@__PURE__*/ _for_of("#ul/4", "<li class=row> </li>", " D ", $for_content__setup);
const $rows = /*@__PURE__*/ _let("rows/5", ($scope) => $for($scope, [$scope.rows, "id"]));
const $selected = /*@__PURE__*/ _let("selected/6", $for_content__selected);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$rows($scope, [{ id: 0 }, { id: 1 }]);
	});
	_on($scope["#button/1"], "click", function() {
		$selected($scope, 0);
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
	$rows($scope, []);
	$selected($scope, null);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
