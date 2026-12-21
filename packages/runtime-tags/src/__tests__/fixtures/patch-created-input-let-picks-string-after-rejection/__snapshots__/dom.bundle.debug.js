// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $if_content3__pick = /*@__PURE__*/ _register("__tests__/template.marko/setup/pick#10", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.pick)));
const $if_content3__setup = $if_content3__pick;
const $if_content2__pick = /*@__PURE__*/ _const("pick", $if_content3__pick);
const $if_content2__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/flip+one+two#8", 5, ($scope) => $if_content2__pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $if_content2__flip = /*@__PURE__*/ _fill("__tests__/template.marko/fill/flip#6", /*@__PURE__*/ _fill_let("flip/2", $if_content2__flip__OR__one__OR__two));
const $if_content2__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__flip($scope, $scope._.input_start)));
const $if_content2__one = /*@__PURE__*/ _const("one", $if_content2__flip__OR__one__OR__two);
const $if_content2__two = /*@__PURE__*/ _const("two", $if_content2__flip__OR__one__OR__two);
const $if_content2__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content2__flip($scope, false);
}));
const $if_content2__setup = ($scope) => {
	$if_content2__input_start._($scope);
	$if_content2__on._($scope);
	$if_content2__one($scope, "one");
	$if_content2__two($scope, "two");
	$if_content2__setup__script($scope);
};
const $if_content2__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content3__setup);
const $if_content2__on = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content2__if($scope, $scope._.on ? 0 : 1));
const $else_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#4", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => _text($scope["#text/0"], $scope._.input_start)));
const $else_content__setup = $else_content__input_start;
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_start)));
const $if_content__setup = $if_content__input_start;
const $if = /*@__PURE__*/ _if("#text/0", "<i> </i>", "D ", $if_content__setup, "<u> </u>", "D ", $else_content__setup);
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$if($scope, globalThis.__PICK_BRANCH_MOVED__ ? 0 : 1);
	$on($scope, true);
}
const $if2 = /*@__PURE__*/ _if("#text/1", "<!><!><button>flip</button>", "b%b ", $if_content2__setup);
const $input_show = ($scope, input_show) => $if2($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_show($scope, input.show);
};
const $input_start = /*@__PURE__*/ _const("input_start", ($scope) => {
	$if_content__input_start($scope);
	$else_content__input_start($scope);
	$if_content2__input_start($scope);
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
