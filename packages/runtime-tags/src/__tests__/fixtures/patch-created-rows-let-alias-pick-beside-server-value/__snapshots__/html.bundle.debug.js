// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !__tests__/template.marko/effect#0;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/out#4;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_rows = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 0);
		let obj = row.o;
		const m = obj.v ? obj.k : "x";
		const a = row.a + "";
		$fg__input_rows && _patch_write($scope1_id, "PatchMarkedWrite:a", a, !_server_guard($scope0_reason, 0));
		const out = m + a;
		_if(() => {
			if (on) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", out)}</b>`);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#3"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		$fg__input_rows && _patch_write($scope1_id, "PatchWrite:m", m, 1);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
		_patch_render($scope1_id, "__tests__/template.marko/setup/m+a#2", $fg__input_rows && "a");
		_scope($scope1_id, {
			m: _write_if($scope0_reason, 0) && m,
			a
		}, "__tests__/template.marko", "2:2", {
			m: "5:10",
			a: "6:10"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	$ui__input_rows && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, { on: $ui__input_rows && on }, "__tests__/template.marko", 0, { on: "1:8" });
}, 1);
