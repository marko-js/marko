// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $books__closures = /* @__PURE__ */ new Set();
	let books = Promise.resolve("none");
	const $loadFn = _resume_scoped(function() {
		books = new Promise((resolve) => globalThis.settleLoad = resolve);
	}, "a0", $scope0_id);
	let [load, pending] = _action($scope0_id, "a1");
	_html(`<p>${_text_mark($scope0_id, "a", pending ? "pending" : "idle")}</p><button>load</button>${_el_mark($scope0_id, "b")}<button>cached</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", books, (b) => {
			const $scope3_id = _scope_id();
			_html(`<span>${_text_mark($scope3_id, "a", b)}</span>`);
			_scope($scope3_id, {});
		});
		_subscribe($books__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		f: $loadFn,
		h: load,
		j: $books__closures
	});
}, 1);
