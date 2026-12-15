// template.marko
var template_default = _template("a", (input) => {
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
	}, "a0", $scope0_id);
	let [save, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", d)} ${_text_mark($scope0_id, "b", pending ? "pending" : "idle", 2)}</p><button>b</button>${_el_mark($scope0_id, "c")}<button>c</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		f: d,
		h: $saveFn,
		j: save
	});
}, 1);
