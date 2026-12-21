// tags/tagged/index.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$1 = ($scope, input) => $input_label($scope, input.label);
var tagged_default = /*@__PURE__*/ _template("__tests__/tags/tagged/index.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $for_content__count__OR__item_id = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+item_id#4", 6, ($scope) => $input_label($scope["#childScope/0"], `${$scope.item_id}:${$scope._.count}`));
const $for_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#3", /*@__PURE__*/ _for_closure("#text/0", $for_content__count__OR__item_id, 6));
const $for_content__setup = $for_content__count;
const $for_content__item = ($scope, item) => $for_content__item_id($scope, item?.id);
const $for_content__item_id = /*@__PURE__*/ _const("item_id", $for_content__count__OR__item_id);
const $for_content__$params = ($scope, row) => $for_content__item($scope, row?.item);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $for_content__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $for_content__setup, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
