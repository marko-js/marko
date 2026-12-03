// tags/tracker.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $shared_content__key__script = _script("__tests__/tags/tracker.marko_1_key#2", ($scope) => console.log(`tracking ${$scope.key}`));
const $shared_content__key = /*@__PURE__*/ _const("key", $shared_content__key__script);
const $shared_content__$params = ($scope, $temp) => $shared_content__key($scope, $temp.key);
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/tracker.marko_0_#shared#1/shared", 0, 0, 0, 0, $shared_content__$params);
const $input_name = ($scope, input_name) => {
	_text($scope["#text/0"], input_name);
	$shared($scope, ($_) => ({ key: input_name }));
};
const $input = ($scope, input) => $input_name($scope, input.name);
var tracker_default = /*@__PURE__*/ _template("__tests__/tags/tracker.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=rename>rename</button><button class=show>show</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b b`)("D l");
const $if_content__name = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_name($scope["#childScope/0"], $scope._.name));
const $if_content__setup = $if_content__name;
const $name = /*@__PURE__*/ _let("name/4", ($scope) => {
	$input_name($scope["#childScope/0"], $scope.name);
	$if_content__name($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$name($scope, "b");
	});
	_on($scope["#button/3"], "click", function() {
		$show($scope, true);
	});
});
function $setup($scope) {
	$name($scope, "a");
	$show($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
