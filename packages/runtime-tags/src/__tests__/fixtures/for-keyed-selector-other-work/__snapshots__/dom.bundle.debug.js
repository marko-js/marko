// template.marko
const $template = "<button>select</button><!><!>";
const $walks = " b%c";
const $for_content__selected = /*@__PURE__*/ _for_selector("#text/1", "selected", ($scope) => {
	_attr_class_item($scope["#div/0"], "active", $scope._.selected === $scope["#LoopKey"]);
	_text($scope["#text/1"], $scope._.selected === $scope["#LoopKey"] ? "yes" : "no");
});
const $for_content__setup = ($scope) => {
	$for_content__selected._($scope);
	$for_content__hidden._($scope);
	$for_content__focused._($scope);
};
const $for_content__hidden = /*@__PURE__*/ _for_selector("#text/1", "hidden", ($scope) => _attr_class_item($scope["#div/2"], "visible", $scope._.hidden !== $scope["#LoopKey"]));
const $for_content__focused = /*@__PURE__*/ _for_selector("#text/1", "focused", ($scope) => _attr_class_item($scope["#div/3"], "blurred", $scope._.focused === $scope["#LoopKey"] === false));
const $selected = /*@__PURE__*/ _let("selected/2", $for_content__selected);
const $hidden = /*@__PURE__*/ _let("hidden/3", $for_content__hidden);
const $focused = /*@__PURE__*/ _let("focused/4", $for_content__focused);
const $for = /*@__PURE__*/ _for_to_unkeyed("#text/1", "<div> </div><div></div><div></div>", " D l b ", $for_content__setup);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$selected($scope, $hidden($scope, $focused($scope, 0)));
}));
function $setup($scope) {
	$selected($scope, null);
	$hidden($scope, null);
	$focused($scope, null);
	$for($scope, [1]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
