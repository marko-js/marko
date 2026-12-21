// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
function check(fail) {
	if (fail) throw new Error("boom");
	return "ok";
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#4",
	"__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0"
]]];
_shells({
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10;D ;<i> </i>",
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko/shell#8": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#10"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#7": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#8",
		"__tests__/template.marko/content#3"
	]]], ";D l%;<em> </em><!><!>"],
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/shell#4": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#7"]]], ";D l%;<p> </p><!><!>"],
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", check($global$1.fail), 1, 4, 0)}</p>`);
		_await($scope1_id, "#text/1", $global$1.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "#text/0", v, 1, 4, 0)}</em>`);
			_try($scope4_id, "#text/1", () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_await($scope5_id, "#text/0", $global$1.nested, (nested) => {
					const $scope7_id = _scope_id();
					_html(`<i>${_text_mark($scope7_id, "#text/0", nested, 1, 4, 0)}</i>`);
					_scope($scope7_id, {}, "__tests__/template.marko", "12:10");
				}, 1, 0, 1);
				_fill_global_subscribe("__tests__/template.marko/global/$global_nested#9", $scope5_id);
			}, void 0, (err) => {
				const $scope6_reason = _scope_reason();
				const $scope6_id = _scope_id();
				_html(`nested ${_text_mark($scope6_id, "#text/0", err.message, 2, 4, 0)}`);
				_scope($scope6_id, {}, "__tests__/template.marko", "11:10");
			}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#8");
			_scope($scope4_id, {}, "__tests__/template.marko", "8:6");
		}, 1, 0, 1);
		_fill_global_subscribe("__tests__/template.marko/global/$global_fail#5", $scope1_id);
		_fill_global_subscribe("__tests__/template.marko/global/$global_promise#6", $scope1_id);
		_scope($scope1_id, {}, "__tests__/template.marko", "6:4");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		let waited = 0;
		_html(`<button>loading ${_text_mark($scope2_id, "#text/1", waited, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
		_script($scope2_id, "__tests__/template.marko/effect#1");
		_scope($scope2_id, { waited }, "__tests__/template.marko", "15:6", { waited: "16:12" });
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<s>caught</s>");
	}, "__tests__/template.marko/content#0", "__tests__/template.marko/content#2", "__tests__/template.marko/shell#4");
	_html("</main>");
}, 1);
