// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $depth__closures = new Set();
	let depth = 1;
	const label = "node";
	const Tree = { content: _content("__tests__/template.marko/content#1", ({ level }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<span>${_escape(label)}${_escape(level)}</span>`);
		_if(() => {
			if (level < depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason(0);
				Tree.content({ level: level + 1 });
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/2");
		_subscribe($depth__closures, _scope($scope1_id, {
			level,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "3:2", { level: "3:16" }), "__tests__/template.marko/subscribe/depth#2");
	}, $scope0_id) };
	_html(`<button>deeper</button>${_el_mark($scope0_id, "#button/0")}`);
	Tree.content({ level: 1 });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		depth,
		label,
		"ClosureScopes:depth/4": $depth__closures
	}, "__tests__/template.marko", 0, {
		depth: "1:6",
		label: "2:8"
	});
}, 1);
