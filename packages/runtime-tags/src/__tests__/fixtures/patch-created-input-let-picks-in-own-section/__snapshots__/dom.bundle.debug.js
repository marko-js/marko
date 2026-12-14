// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(6, ($scope) => _text($scope["#text/0"], $scope.flip ? $scope.two : $scope.one), "__tests__/template.marko_1_flip#3_one#4_two#5/setup", 2);
const $if_content__flip__OR__add1__OR__add = /*@__PURE__*/ _or(10, ($scope) => _text($scope["#text/1"], ($scope.flip ? $scope.add2 : $scope.add1)(10)), "__tests__/template.marko_1_flip#3_add1#8_add2#9/setup", 2);
const $if_content__flip = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_flip#3/fill", "flip/3", ($scope) => {
	$if_content__flip__OR__one__OR__two($scope);
	$if_content__flip__OR__add1__OR__add($scope);
});
const $if_content__input_start = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start), "__tests__/template.marko_1_input_start#0:4/setup");
const $if_content__one = /*@__PURE__*/ _const("one", $if_content__flip__OR__one__OR__two);
const $if_content__two = /*@__PURE__*/ _const("two", $if_content__flip__OR__one__OR__two);
const $if_content__add = /*@__PURE__*/ _const("add1", $if_content__flip__OR__add1__OR__add);
const $if_content__add2 = /*@__PURE__*/ _const("add2", $if_content__flip__OR__add1__OR__add);
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/2"], "click", function() {
	$if_content__flip($scope, false);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__one($scope, "one");
	$if_content__two($scope, "two");
	$if_content__add($scope, $add);
	$if_content__add2($scope, $add2);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<b> </b><i> </i><button>flip</button>", "D lD l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
function $add(v) {
	return v + 1;
}
function $add2(v) {
	return v + 2;
}
_resumed["__tests__/template.marko_1/add"] = $add;
_resumed["__tests__/template.marko_1/add2"] = $add2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
