// template.marko
const $template = "<output id=out></output><button class=call>call</button><pre></pre>";
const $walks = "0&b b b";
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => _return($scope, $_return($scope)));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/3"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/2"]).onclick = $scope.fn;
	}
});
const $fn = _var_resume("__tests__/template.marko/var/fn#1", /*@__PURE__*/ _const("fn", $fn__script));
const $input_title = ($scope, input_title) => $Make_content__title($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $fn);
}
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$_return#0 title")] = $_return;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
