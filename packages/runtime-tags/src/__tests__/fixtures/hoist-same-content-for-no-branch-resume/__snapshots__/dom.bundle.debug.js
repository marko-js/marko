// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $for_content__el_getter = /*@__PURE__*/ _hoist("#div/0");
const $for_content__item__script = _script("__tests__/template.marko/effect/item#0", ($scope) => {
	for (const div of $for_content__el_getter($scope)) div.textContent = $scope.item;
});
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__item__script);
const $for_content__$params = $for_content__item;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<div></div>", " ", 0, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items]);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
