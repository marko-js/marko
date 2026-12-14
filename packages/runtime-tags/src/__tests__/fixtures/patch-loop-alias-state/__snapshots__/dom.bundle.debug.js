// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content__count__OR__name__OR__item_id = /*@__PURE__*/ _or(5, ($scope) => _text($scope["#text/0"], $scope.name + "/" + $scope.item_id + "#" + $scope._.count), "__tests__/template.marko_1_count#0:5_name#3_item_id#4/setup", 2);
const $for_content__count = /*@__PURE__*/ _for_closure("#text/0", $for_content__count__OR__name__OR__item_id, "__tests__/template.marko_1_count#0:5/setup", 6);
const $for_content__setup = $for_content__count;
const $for_content__name = /*@__PURE__*/ _const("name", $for_content__count__OR__name__OR__item_id);
const $for_content__item_id = /*@__PURE__*/ _const("item_id", $for_content__count__OR__name__OR__item_id);
const $for_content__$params = ($scope, item) => {
	$for_content__name($scope, item.name);
	$for_content__item_id($scope, item.id);
};
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", $for_content__count);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/0", "<p> </p>", "D ", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, (item) => item.id]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
