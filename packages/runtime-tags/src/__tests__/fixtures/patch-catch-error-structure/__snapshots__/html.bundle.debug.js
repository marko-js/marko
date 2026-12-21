// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
function boom(error) {
	throw error;
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#2"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2 !__tests__/template.marko/effect#3",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";D%b D ;<main><!><button> </button></main>"],
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;Db%;<b>missing <!></b>",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8,<i>failed</i>",
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $wg__input_error = _write_guard($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	let count = 0;
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_error#1", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4"), $cg__input_error && "__tests__/template.marko/subscribe/input_error#1", $wg__input_error);
		$wg__input_error || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_if(() => {
			if (err.status === 404) {
				const $scope3_id = _scope_id();
				_html(`<b>missing ${_text_mark($scope3_id, "#text/0", err.message, 2, 4, 0)}</b>`);
				_scope($scope3_id, { _: _write_if($scope2_reason, 1) && _scope_with_id($scope2_id) }, "__tests__/template.marko", "12:8");
				return 0;
			} else {
				const $scope4_id = _scope_id();
				_html("<i>failed</i>");
				_write_if($scope2_reason, 0) && _scope($scope4_id, {}, "__tests__/template.marko", "15:8");
				return 1;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#6", "__tests__/template.marko/shell#8"]);
		_for_of(err.items, (item) => {
			const $scope5_id = _scope_id();
			_html(`<span>${_text_mark($scope5_id, "#text/0", item, 1, 4, 0)}</span>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "18:8");
		}, 0, $scope2_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#9");
		_script($scope2_id, "__tests__/template.marko/effect#3");
		_scope($scope2_id, { err_message: _unfilled_if($scope2_reason, 0) && err?.message }, "__tests__/template.marko", "8:6", { err_message: ["err.message", "8:13"] });
	}, 0, "__tests__/template.marko/content#2", "__tests__/template.marko/shell#5");
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#4", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_error/7": $wi__input_error && _unfilled_if($scope0_reason, 0) && $input_error__closures
	}, "__tests__/template.marko", 0, { count: "4:6" });
}, 1);
