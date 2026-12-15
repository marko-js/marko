// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let saved = "a";
	let d = saved;
	const $saveFn = _resume_scoped(function(next) {
		d = next;
		return new Promise((resolve, reject) => {
			globalThis.settle = {
				resolve() {
					saved = next;
					resolve();
				},
				reject
			};
		});
	}, "__tests__/template.marko_0/saveFn2", $scope0_id);
	let [save, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#8/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)} ${_text_mark($scope0_id, "#text/1", pending ? "pending" : "idle", 2)}</p><button>b</button>${_el_mark($scope0_id, "#button/2")}<button>c</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		d,
		$saveFn,
		save
	}, "__tests__/template.marko", 0, {
		d: "2:8",
		$saveFn: 0,
		save: "3:10"
	});
}, 1);
