// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__setup = ($scope) => _attr($scope["#x-probe/0"], "data-id", $scope._["#LoopKey"]);
const $for_content__if = /*@__PURE__*/ _if("#text/1", "<x-probe></x-probe>", " ", $if_content__setup);
const $for_content__input_show = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_show#1", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__if($scope, $scope._.input_show ? 0 : 1), 5));
const $for_content__setup = ($scope) => {
	$for_content__input_show._($scope);
	_text($scope["#text/0"], $scope["#LoopKey"]);
};
const $for = /*@__PURE__*/ _for_of("#text/0", "<p> </p><!><!>", "D l%", $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_show($scope, input.show);
};
const $input_show = /*@__PURE__*/ _const("input_show", $for_content__input_show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
