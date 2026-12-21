// template.marko
const $Pick_content__walks = "b%b b";
const $Pick_content__template = "<!><!><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__pick = /*@__PURE__*/ _register("__tests__/template.marko/setup/pick#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.pick)));
const $if_content2__setup = $if_content2__pick;
const $Pick_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content2__setup);
const $Pick_content__on = /*@__PURE__*/ _closure_get("on/7", ($scope) => $Pick_content__if($scope, $scope._.on ? 0 : 1));
const $Pick_content__pick = /*@__PURE__*/ _const("pick", $if_content2__pick);
const $Pick_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+one+two#5", 8, ($scope) => $Pick_content__pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $Pick_content__one = /*@__PURE__*/ _const("one", $Pick_content__flip__OR__one__OR__two);
const $Pick_content__two = /*@__PURE__*/ _const("two", $Pick_content__flip__OR__one__OR__two);
const $Pick_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$Pick_content__flip($scope, false);
}));
const $Pick_content__setup = ($scope) => {
	$Pick_content__on($scope);
	$Pick_content__one($scope, "one");
	$Pick_content__two($scope, "two");
	$Pick_content__setup__script($scope);
};
const $Pick_content__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#4", /*@__PURE__*/ _fill_let("flip/5", $Pick_content__flip__OR__one__OR__two));
const $Pick_content__start = $Pick_content__flip;
const $Pick_content__$params = ($scope, $params2) => $Pick_content__$temp($scope, $params2[0]);
const $Pick_content__$temp = ($scope, $temp) => $Pick_content__start($scope, $temp.start);
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Pick_content__start($scope["#childScope/0"], $scope._.input_start)));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Pick_content__setup($scope["#childScope/0"]);
};
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($Pick_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($Pick_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
