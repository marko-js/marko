// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content__count__OR__name__OR__item_id = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+name+item_id#4", 5, ($scope) => _text($scope["#text/0"], $scope.name + "/" + $scope.item_id + "#" + $scope._.count), 2);
const $for_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#3", /*@__PURE__*/ _for_closure("#text/0", $for_content__count__OR__name__OR__item_id, 6));
const $for_content__setup = $for_content__count;
const $for_content__name = /*@__PURE__*/ _const("name", $for_content__count__OR__name__OR__item_id);
const $for_content__item_id = /*@__PURE__*/ _const("item_id", $for_content__count__OR__name__OR__item_id);
const $for_content__$params = ($scope, item) => {
	$for_content__name($scope, item.name);
	$for_content__item_id($scope, item.id);
};
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $for_content__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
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
