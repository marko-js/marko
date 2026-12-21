// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
const $if_content2__second__OR__tail = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.second + ":" + $scope._.tail.join("+")));
const $if_content2__second = /*@__PURE__*/ _register("__tests__/template.marko/setup/second#10", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__second__OR__tail));
const $if_content2__setup = ($scope) => {
	$if_content2__second._($scope);
	$if_content2__tail._($scope);
};
const $if_content2__tail = /*@__PURE__*/ _register("__tests__/template.marko/setup/tail#11", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__second__OR__tail));
const $for_content2__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content2__setup);
const $for_content2__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#9", /*@__PURE__*/ _fill_let("open/6", ($scope) => $for_content2__if($scope, $scope.open ? 0 : 1)));
const $for_content2__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content2__open($scope, !$scope.open);
}));
const $for_content2__setup = ($scope) => {
	$for_content2__open($scope, true);
	$for_content2__setup__script($scope);
};
const $for_content2__$params = ($scope, $temp2) => $for_content2__$temp($scope, $temp2);
const $for_content2__$temp = ($scope, $temp2) => {
	$for_content2__tail($scope, (([, , ...tail]) => tail)($temp2));
	_text($scope["#text/1"], $temp2[0]);
	$for_content2__second($scope, $temp2[1]);
};
const $for_content2__tail = /*@__PURE__*/ _const("tail", $if_content2__tail);
const $for_content2__second = /*@__PURE__*/ _const("second", $if_content2__second);
const $if_content__name__OR__details__OR__x__OR__others = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.name + $scope._.x + ":" + Object.keys($scope._.details).join("+") + ":" + Object.keys($scope._.others).join("+")), 3);
const $if_content__name = /*@__PURE__*/ _register("__tests__/template.marko/setup/name#4", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__details._($scope);
	$if_content__x._($scope);
	$if_content__others._($scope);
};
const $if_content__details = /*@__PURE__*/ _register("__tests__/template.marko/setup/details#5", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__x = /*@__PURE__*/ _register("__tests__/template.marko/setup/x#6", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__details__OR__x__OR__others));
const $if_content__others = /*@__PURE__*/ _register("__tests__/template.marko/setup/others#7", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__name__OR__details__OR__x__OR__others));
const $for_content__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/6", ($scope) => $for_content__if($scope, $scope.open ? 0 : 1)));
const $for_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$for_content__open($scope, !$scope.open);
}));
const $for_content__setup = ($scope) => {
	_text($scope["#text/1"], $scope["#LoopKey"]);
	$for_content__open($scope, true);
	$for_content__setup__script($scope);
};
const $for_content__$params = ($scope, $temp) => $for_content__$temp($scope, $temp);
const $for_content__$temp = ($scope, $temp) => {
	$for_content__details($scope, (({ id, name, ...details }) => details)($temp));
	$for_content__others($scope, (({ id, name, x, ...others }) => others)($temp));
	$for_content__name($scope, $temp.name);
	$for_content__x($scope, $temp.x);
};
const $for_content__details = /*@__PURE__*/ _const("details", $if_content__details);
const $for_content__others = /*@__PURE__*/ _const("others", $if_content__others);
const $for_content__name = /*@__PURE__*/ _const("name", $if_content__name);
const $for_content__x = /*@__PURE__*/ _const("x", $if_content__x);
const $for = /*@__PURE__*/ _for_of("#text/0", "<button> </button><!><!>", " D l%", $for_content__setup, $for_content__$params);
const $input_items = ($scope, input_items) => $for($scope, [input_items, (item) => item.id]);
const $for2 = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<button> </button><!><!>", " D l%", $for_content2__setup, $for_content2__$params);
const $input_pairs = ($scope, input_pairs) => $for2($scope, [input_pairs]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_pairs($scope, input.pairs);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
