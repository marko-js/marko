// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_3*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_rows#0:5/subscribe;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; b%;<button>add</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_data = _client_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $rows__closures = new Set();
	let rows = [1];
	_html(`<button>add</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_for_of(rows, (row) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", row)}: ${_text_mark($scope2_id, "#text/1", len(input.data), _write_guard($scope0_reason, 0) * 2)}</p>`);
			$cg__input_data && _patch_render($scope2_id, "__tests__/template.marko_2_input_data#0:4/subscribe");
			_subscribe($wi__input_data && $input_data__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), $cg__input_data && "__tests__/template.marko_2_input_data#0:4/subscribe");
		}, 0, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_subscribe($rows__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko_1_rows#0:5/subscribe");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_rows#5/fill", rows);
	_scope($scope0_id, {
		input_data: input.data,
		rows,
		"ClosureScopes:input_data/6": $wi__input_data && $input_data__closures,
		"ClosureScopes:rows/7": $rows__closures
	}, "__tests__/template.marko", 0, {
		input_data: ["input.data"],
		rows: "4:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_data#4/subscribers", "input_data");
}, 1);
