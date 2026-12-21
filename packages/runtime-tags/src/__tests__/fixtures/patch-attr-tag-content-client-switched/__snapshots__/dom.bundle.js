// tags/custom-tag.marko
const $template = "<div><!></div>";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_thing = $dynamicTag;

// template.marko
const $thing_content4 = /*@__PURE__*/ _content$1("a5", "Bye");
const $thing_content3 = /*@__PURE__*/ _content$1("a4", "Goodbye");
const $thing_content2 = /*@__PURE__*/ _content$1("a3", "Hello");
const $thing_content__input_name = /*@__PURE__*/ _closure_get_setup("a2", 9, ($scope) => _text($scope.a, $scope._._.g), ($scope) => $scope._._, "a8", 0);
const $thing_content = /*@__PURE__*/ _content$1("a1", "Hi <!>", "b%", $thing_content__input_name);
const $if_content__input_x = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(2, 0, ($scope) => {
	let $thing2;
	if ($scope._.f) $thing2 = attrTag({ content: $thing_content($scope) });
	else $thing2 = attrTag({ content: $thing_content4($scope) });
	$input_thing($scope.a, $thing2);
}));
const $if = /*@__PURE__*/ _if(2, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content__input_x);
const $on = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(7, ($scope) => {
	let $thing;
	if ($scope.h) $thing = attrTag({ content: $thing_content2($scope) });
	else $thing = attrTag({ content: $thing_content3($scope) });
	$input_thing($scope.b, $thing);
	$if($scope, $scope.h ? 0 : 1);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$on($scope, !$scope.h);
}));
