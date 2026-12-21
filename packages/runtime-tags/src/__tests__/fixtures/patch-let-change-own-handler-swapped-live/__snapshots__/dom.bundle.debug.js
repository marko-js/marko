// template.marko
const $template = "<p>Last <!></p><!><span> </span>";
const $walks = "Db%l%bD l";
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#3", "count/4", ($scope) => _text($scope["#text/2"], $scope.count));
const $if_content__handler = _let("handler/3", ($scope) => $if_content__count($scope, 0, $scope.handler));
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$if_content__handler($scope, (next) => {
			$last($scope._, -next);
		});
	});
	_on($scope["#button/1"], "click", function() {
		$if_content__count($scope, +$scope.count + 1);
	});
});
const $if_content__setup = ($scope) => {
	$if_content__handler($scope, $handler($scope));
	$if_content__setup__script($scope);
};
const $last = _let("last/7", ($scope) => _text($scope["#text/0"], $scope.last));
function $setup($scope) {
	$last($scope, 0);
}
const $if = /*@__PURE__*/ _if("#text/1", "<button class=swap>swap</button><button class=inc> </button>", " b D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_title = ($scope, input_title) => _text($scope["#text/2"], input_title);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $handler = ($scope) => (next) => {
	$last($scope._, next);
};
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
