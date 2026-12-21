// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_start$1($scope["#childScope/0"], $scope._.input_start)));
const $if_content__setup = ($scope) => {
	$if_content__input_start._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/pick-box.marko
const $template = "<!><!><button>flip</button>";
const $walks = "b%b b";
const $if_content__pick = /*@__PURE__*/ _register("__tests__/tags/pick-box.marko/setup/pick#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.pick)));
const $if_content__setup = $if_content__pick;
const $if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $pick = /*@__PURE__*/ _const("pick", $if_content__pick);
const $flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/tags/pick-box.marko/setup/flip+one+two#2", 9, ($scope) => $pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $one = /*@__PURE__*/ _const("one", $flip__OR__one__OR__two);
const $two = /*@__PURE__*/ _const("two", $flip__OR__one__OR__two);
const $setup__script = _script("__tests__/tags/pick-box.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$flip($scope, false);
}));
function $setup($scope) {
	$if($scope, true ? 0 : 1);
	$one($scope, "one");
	$two($scope, "two");
	$setup__script($scope);
}
const $flip = /*@__PURE__*/ _fill("__tests__/tags/pick-box.marko/fill/flip#1", /*@__PURE__*/ _fill_let("flip/6", $flip__OR__one__OR__two));
const $input_start = $flip;
const $input = ($scope, input) => $input_start($scope, input.start);
var pick_box_default = /*@__PURE__*/ _template("__tests__/tags/pick-box.marko", $template, $walks, $setup, $input);
