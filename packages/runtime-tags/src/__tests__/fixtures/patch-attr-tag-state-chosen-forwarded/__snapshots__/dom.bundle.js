// tags/inner.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_thing$1 = $dynamicTag;

// tags/custom-tag.marko
const $input_thing = ($scope, input_thing) => $input_thing$1($scope.a, input_thing);

// template.marko
const $thing_content2 = /*@__PURE__*/ _content$1("a3", "Goodbye");
const $thing_content__input_name = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.a, $scope._.e), 0, "a5", 0);
const $thing_content = /*@__PURE__*/ _content$1("a1", "Hello <!>", "b%", $thing_content__input_name);
const $on = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => {
	let $thing;
	if ($scope.f) $thing = attrTag({ content: $thing_content($scope) });
	else $thing = attrTag({ content: $thing_content2($scope) });
	$input_thing($scope.b, $thing);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.f);
}));
