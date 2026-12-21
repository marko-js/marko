// template.marko
const $template = "<button class=add>add</button><!><!>";
const $walks = " b%c";
const $for_content__a = /*@__PURE__*/ _let("a/5");
const $for_content__item_v = ($scope, item_v) => {
	_text($scope["#text/1"], item_v);
	$for_content__a($scope, {
		v: item_v,
		self: $a($scope)
	});
};
const $for_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.a.v, $scope.a.self() === $scope.a);
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__$params = ($scope, item) => $for_content__item_v($scope, item?.v);
const $for = /*@__PURE__*/ _for_of("#text/1", "<button class=row> </button>", " D ", $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _let("items/5", ($scope) => $for($scope, [$scope.items, "id"]));
const $input_items = $items;
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$items($scope, [...$scope.items, {
		id: 3,
		v: "c"
	}]);
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_items($scope, input.items);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
