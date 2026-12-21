// template.marko
const $template = "<ul></ul><button>refresh</button>";
const $walks = " b b";
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item?.text);
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _let("items/2", ($scope) => $for($scope, [$scope.items, "id"]));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, [...$scope.items]);
}));
function $setup($scope) {
	$items($scope, [{
		id: "a",
		text: "first"
	}, {
		id: null,
		text: "second"
	}]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
