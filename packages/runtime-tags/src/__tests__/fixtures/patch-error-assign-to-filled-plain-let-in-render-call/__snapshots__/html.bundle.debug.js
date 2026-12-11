// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell __tests__/template.marko_1_mode#0:4/setup;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = "a";
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			const bump = _resume_scoped(() => {
				count = 1;
				return count;
			}, "__tests__/template.marko_1/bump", $scope1_id);
			_html(`<span>${_text_mark($scope1_id, "#text/0", mode === "a" && bump())}</span>`);
			_patch_let($scope1_id, "__tests__/template.marko_1_count#1/fill", count);
			_scope($scope1_id, {
				count,
				bump,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "2:2", {
				count: "3:8",
				bump: "4:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko_0_mode#4/fill", mode);
	_scope($scope0_id, { mode }, "__tests__/template.marko", 0, { mode: "1:6" });
}, 1);
