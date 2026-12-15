// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let saved = "a";
	let d = saved;
	const $saveFn = _resume_scoped(function(next) {
		d = next;
		return new Promise((resolve) => {
			(globalThis.settles ||= {})[next] = () => {
				saved = next;
				resolve();
			};
		});
	}, "a0", $scope0_id);
	let [save] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p><button>b</button>${_el_mark($scope0_id, "b")}<button>c</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		e: d,
		g: $saveFn,
		i: save
	});
}, 1);
