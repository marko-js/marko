// tags/rows.marko
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $for_content__input_row = /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__dynamicTag($scope, $scope._.e), "b0", 5);
const $for = /*@__PURE__*/ _for_until_unkeyed(0, "<li><!></li>", "D%", $for_content__input_row);
const $input_count = ($scope, input_count) => $for($scope, [input_count]);

// tags/wrap.marko
const $inputopendivsection_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $inputopendivsection_content__input_actions = /*@__PURE__*/ _closure_get(5, ($scope) => $inputopendivsection_content__dynamicTag($scope, $scope._.e), "c1", 0, "c2", 0);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, /* @__PURE__ */ _content$1("c0", "<!><!><!>", "b%", $inputopendivsection_content__input_actions));
const $input_open = ($scope, input_open) => $dynamicTag($scope, input_open ? "div" : "section");

// template.marko
const $row_content__setup = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, $scope._.g > 1 ? 1 : 2);
}));
const $row_content = _content$1("a1", "<button>row</button>", " ", $row_content__setup);
const $actions_content__input_title = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.f), "a2", 0, "a4", 0);
const $actions_content = _content$1("a3", "<em> </em>", "D ", $actions_content__input_title);
const $count = /*@__PURE__*/ _fill_let("a5", 6, ($scope) => {
	$input_count($scope.a, $scope.g);
	$input_open($scope.b, $scope.g > 1);
});
