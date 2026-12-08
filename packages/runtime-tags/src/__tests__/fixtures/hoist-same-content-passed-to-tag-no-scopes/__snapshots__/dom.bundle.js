// tags/child.marko
const $template = "<!><!><!>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// template.marko
const $child_content__el_getter = /*@__PURE__*/ _hoist(0);
const $child_content__input_label__script = _script("a0", ($scope) => {
	for (const div of $child_content__el_getter($scope)) div.textContent = $scope._._.e;
});
const $child_content__input_label = /*@__PURE__*/ _closure_get(6, $child_content__input_label__script, ($scope) => $scope._._, "a1");
const $child_content = /*@__PURE__*/ _content("a2", "<div></div>", " ", $child_content__input_label);
const $if_content__setup = ($scope) => $input_content_direct($scope.a, $child_content($scope));
const $if = /*@__PURE__*/ _if(1, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $show = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));
