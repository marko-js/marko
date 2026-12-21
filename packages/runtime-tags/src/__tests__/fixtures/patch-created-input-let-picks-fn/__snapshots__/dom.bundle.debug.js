// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__pick = /*@__PURE__*/ _register("__tests__/template.marko/setup/pick#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.pick(10))));
const $if_content2__setup = $if_content2__pick;
const $if_content__pick = /*@__PURE__*/ _const("pick", $if_content2__pick);
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+one+two#6", 5, ($scope) => $if_content__pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $if_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#4", /*@__PURE__*/ _fill_let("flip/2", $if_content__flip__OR__one__OR__two));
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__flip($scope, $scope._.input_start)));
const $if_content__one = /*@__PURE__*/ _const("one", $if_content__flip__OR__one__OR__two);
const $if_content__two = /*@__PURE__*/ _const("two", $if_content__flip__OR__one__OR__two);
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__flip($scope, true);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$if_content__on._($scope);
	$if_content__one($scope, $one);
	$if_content__two($scope, $two);
	$if_content__setup__script($scope);
};
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content2__setup);
const $if_content__on = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.on ? 0 : 1));
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><button>flip</button>", "b%b ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
function $one(v) {
	return v + 1;
}
function $two(v) {
	return v + 2;
}
_resumed["__tests__/template.marko/fn/$one#0"] = $one;
_resumed["__tests__/template.marko/fn/$two#1"] = $two;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
