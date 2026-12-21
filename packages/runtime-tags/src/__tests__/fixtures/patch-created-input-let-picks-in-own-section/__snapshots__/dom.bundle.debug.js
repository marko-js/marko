// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+one+two#6", 6, ($scope) => _text($scope["#text/0"], $scope.flip ? $scope.two : $scope.one), 2);
const $if_content__flip__OR__add1__OR__add = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+add1+add2#7", 10, ($scope) => _text($scope["#text/1"], ($scope.flip ? $scope.add2 : $scope.add1)(10)), 2);
const $if_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#4", /*@__PURE__*/ _fill_let("flip/3", ($scope) => {
	$if_content__flip__OR__one__OR__two($scope);
	$if_content__flip__OR__add1__OR__add($scope);
}));
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start)));
const $if_content__one = /*@__PURE__*/ _const("one", $if_content__flip__OR__one__OR__two);
const $if_content__two = /*@__PURE__*/ _const("two", $if_content__flip__OR__one__OR__two);
const $if_content__add = /*@__PURE__*/ _const("add1", $if_content__flip__OR__add1__OR__add);
const $if_content__add2 = /*@__PURE__*/ _const("add2", $if_content__flip__OR__add1__OR__add);
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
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
_resumed["__tests__/template.marko/fn/$add#0"] = $add;
_resumed["__tests__/template.marko/fn/$add2#1"] = $add2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
