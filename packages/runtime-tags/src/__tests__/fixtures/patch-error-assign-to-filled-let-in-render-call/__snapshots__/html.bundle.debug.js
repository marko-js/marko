// template.marko
const $template = "<p> </p><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;D l%;<p> </p><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell __tests__/template.marko_1_mode#0:5/setup __tests__/template.marko_1_handler#0:7/setup;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = "a";
	let last = 0;
	const handler = mode === "a" ? _resume_scoped((n) => {
		last = n;
	}, "__tests__/template.marko_0/handler", $scope0_id) : _resume_scoped((n) => {
		last = -n;
	}, "__tests__/template.marko_0/handler2", $scope0_id);
	_html(`<p>${_text_mark($scope0_id, "#text/0", last, 1, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			const bump = _resume_scoped(() => {
				count = 1;
				return count;
			}, "__tests__/template.marko_1/bump", $scope1_id);
			_html(`<span>${_text_mark($scope1_id, "#text/0", mode === "a" && bump())}</span>`);
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "__tests__/template.marko_1_count#1/fill", count, $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				bump,
				_: _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "5:2", {
				count: "6:8",
				bump: "7:10",
				"TagVariableChange:count": ["countChange", "6:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko_0_mode#5/fill", mode);
	_scope($scope0_id, {
		mode,
		handler: _write_if($scope0_reason, 0) && handler
	}, "__tests__/template.marko", 0, {
		mode: "1:6",
		handler: "3:8"
	});
}, 1);
