// template.marko
const $template = "<main><div></div><button>c <!></button></main>";
const $walks = "D b Db%m";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b Db%;<main><div></div><button>c <!></button></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;Db%;<span>hi <!></span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_msg = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main><div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<span>hi ${_text_mark($scope1_id, "#text/0", input.msg, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_msg#3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:6");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_show)}<button>c ${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_msg && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_msg#3", "input_msg");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_msg: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.msg,
		count
	}, "__tests__/template.marko", 0, {
		input_msg: ["input.msg"],
		count: "1:6"
	}) || $fg__input_msg && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_msg", input.msg, !_server_guard($scope0_reason, 1));
}, 1);
